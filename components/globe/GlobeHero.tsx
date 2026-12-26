"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { globePins } from "@/content/globe";
import { GlobePanel } from "./GlobePanel";
import { StaticGlobe } from "./StaticGlobe";

// The 3D code is big, so it loads only in the browser, after the page text appears.
const EarthScene = dynamic(() => import("./EarthScene"), { ssr: false, loading: () => <GlobeLoading /> });

function GlobeLoading() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="h-56 w-56 rounded-full bg-[radial-gradient(circle_at_35%_30%,#1b4d8f,#0a1a3a_60%,transparent_70%)] shadow-[0_0_80px_-10px_#38d9f5] motion-safe:animate-pulse" />
    </div>
  );
}

export function canUseWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const ok = !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
    return ok && (navigator.hardwareConcurrency ?? 4) >= 2;
  } catch {
    return false;
  }
}

const DEFAULT_DISTANCE = 3.1;

export function GlobeHero() {
  const [mode, setMode] = useState<"checking" | "3d" | "static">("checking");
  const [isTouch, setIsTouch] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [distance, setDistance] = useState(DEFAULT_DISTANCE);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setIsTouch(window.matchMedia?.("(pointer: coarse)").matches ?? false);
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    setReduce(mq?.matches ?? false);
    const onMq = () => setReduce(mq!.matches);
    mq?.addEventListener?.("change", onMq);
    setMode(canUseWebGL() ? "3d" : "static");
    return () => mq?.removeEventListener?.("change", onMq);
  }, []);

  const select = useCallback((id: string) => { setSelected(id); setDistance(2.75); }, []);
  const close = useCallback(() => { setSelected(null); setDistance(DEFAULT_DISTANCE); }, []);

  return (
    <div className="relative">
      <div className="relative mx-auto aspect-square w-full max-w-[640px]">
        {mode === "3d" && (
          <>
            <EarthScene selectedId={selected} onSelect={select} isTouch={isTouch} reducedMotion={reduce}
              distance={distance} hoveredId={hovered} onHover={setHovered} labelRefs={labelRefs} />
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {globePins.map((p, i) => {
                const hot = hovered === p.id || selected === p.id;
                return (
                  <button key={p.id} type="button" ref={(el) => { labelRefs.current[i] = el; }}
                    onClick={() => select(p.id)} onMouseEnter={() => setHovered(p.id)} onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(p.id)} onBlur={() => setHovered(null)} style={{ opacity: 0 }} aria-label={`Open ${p.label}`}
                    className={`absolute left-0 top-0 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-lg backdrop-blur-md will-change-transform ${hot ? "z-10 border-white/60 bg-white text-slate-900" : "border-cyan-300/30 bg-slate-950/75 text-cyan-50"}`}>
                    {p.label}
                  </button>
                );
              })}
            </div>
            <div className="absolute bottom-3 right-3 flex flex-col gap-2">
              <button type="button" aria-label="Zoom in" onClick={() => setDistance((d) => Math.max(1.8, d - 0.35))} className="glass grid h-11 w-11 place-items-center rounded-lg text-lg hover:text-accent">+</button>
              <button type="button" aria-label="Zoom out" onClick={() => setDistance((d) => Math.min(4.2, d + 0.35))} className="glass grid h-11 w-11 place-items-center rounded-lg text-lg hover:text-accent">−</button>
              <button type="button" aria-label="Reset view" onClick={close} className="glass grid h-11 w-11 place-items-center rounded-lg hover:text-accent">↺</button>
            </div>
          </>
        )}
        {mode === "static" && <StaticGlobe onSelect={select} />}
        {mode === "checking" && <GlobeLoading />}
        <p className="pointer-events-none absolute bottom-3 left-3 text-xs text-muted">
          {isTouch ? "Tap a pin to explore" : "Drag to rotate · click a pin to explore"}
        </p>
      </div>
      <nav aria-label="Explore sections" className="mt-4 flex flex-wrap justify-center gap-2">
        {globePins.map((p) => (
          <button key={p.id} type="button" onClick={() => select(p.id)}
            className={`chip min-h-[36px] hover:border-accent ${selected === p.id ? "!border-accent !text-accent" : ""}`}>
            {p.label}
          </button>
        ))}
      </nav>
      {selected && <GlobePanel key={selected} id={selected} onClose={close} />}
    </div>
  );
}
