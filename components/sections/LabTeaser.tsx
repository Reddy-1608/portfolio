import Link from "next/link";
import { runGuard } from "@/lib/lab/engine";
import { LAB_ATTACKS } from "@/content/lab-attacks";
import { LAYER_NAMES } from "@/lib/lab/types";

export function LabTeaser() {
  const a = LAB_ATTACKS[0];
  const r = runGuard(a.text, a.mode);
  return (
    <section className="border-y border-border bg-bg-soft py-20 md:py-24" aria-labelledby="lab-teaser">
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow">Live lab</p>
          <h2 id="lab-teaser" className="mt-2 text-3xl font-bold md:text-4xl">Try to break my AI</h2>
          <p className="mt-3 text-muted">Throw prompt injection, jailbreaks or hidden instructions at it. You see which defence layer caught you, and why.</p>
          <Link href="/lab/" className="btn btn-primary mt-6">Open the lab →</Link>
        </div>
        <div className="card p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">{a.kind}</p>
          <p className="mt-2 font-mono text-sm">{a.text}</p>
          <p className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-rose-500 px-2 py-1 font-mono text-xs font-bold text-white">BLOCKED</span>
            <span className="font-mono text-sm">{r.layer && LAYER_NAMES[r.layer]}</span>
          </p>
          <p className="mt-2 text-sm text-muted">{r.reason}</p>
        </div>
      </div>
    </section>
  );
}
