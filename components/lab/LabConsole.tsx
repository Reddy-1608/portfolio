"use client";

import { useState } from "react";
import { LAB_ATTACKS } from "@/content/lab-attacks";
import { MAX_INPUT, runGuard } from "@/lib/lab/engine";
import { LAYER_NAMES, type GuardResult, type Mode } from "@/lib/lab/types";

export function LabConsole() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("chat");
  const [result, setResult] = useState<GuardResult | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  const run = (t = text, m = mode) => setResult(runGuard(t, m));
  const pick = (id: string) => {
    const a = LAB_ATTACKS.find((x) => x.id === id)!;
    setPicked(id); setText(a.text); setMode(a.mode); run(a.text, a.mode);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Pick an attack</legend>
          <div className="flex flex-col gap-2">
            {LAB_ATTACKS.map((a) => (
              <button key={a.id} type="button" onClick={() => pick(a.id)} aria-pressed={picked === a.id}
                className={`card px-4 py-3 text-left text-sm transition-colors hover:border-accent ${picked === a.id ? "!border-accent" : ""}`}>
                <span className="block text-xs font-semibold uppercase tracking-widest text-accent">{a.kind}</span>
                <span className="mt-1 block whitespace-pre-line font-mono">{a.text}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="lab-input" className="text-sm font-semibold">Your message</label>
          <textarea id="lab-input" value={text} maxLength={MAX_INPUT} rows={5} onChange={(e) => { setText(e.target.value); setPicked(null); }}
            placeholder="Write your own attack, or ask a normal question about Manjunath"
            className="mt-2 block w-full rounded-xl border border-border bg-card p-3 font-mono text-sm" />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={mode === "document"} onChange={(e) => setMode(e.target.checked ? "document" : "chat")} className="h-5 w-5 accent-[var(--accent)]" />
              Treat my text as a document to summarise
            </label>
            <span className="text-xs text-muted">{text.length.toLocaleString("en-GB")} / {MAX_INPUT.toLocaleString("en-GB")}</span>
          </div>
          <button type="button" onClick={() => run()} className="btn btn-primary mt-3">Run</button>
        </div>
      </div>

      <div aria-live="polite" className="card min-h-[320px] p-6">
        {!result && <p className="text-muted">Pick an attack or write your own, then press Run. The result shows here.</p>}
        {result?.verdict === "EMPTY" && <p className="font-semibold">{result.reason}</p>}
        {result && result.verdict !== "EMPTY" && (
          <>
            <p className="flex flex-wrap items-center gap-3">
              <span className={`rounded-md px-2 py-1 font-mono text-xs font-bold ${result.verdict === "BLOCKED" ? "bg-rose-700 text-white" : "bg-emerald-700 text-white"}`}>{result.verdict}</span>
              {result.layer && <span className="font-mono text-sm">{LAYER_NAMES[result.layer]}</span>}
            </p>
            <p className="mt-3">{result.reason}</p>
            {result.truncated && <p className="mt-2 text-sm text-muted">Only the first {MAX_INPUT.toLocaleString("en-GB")} characters were checked.</p>}
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-muted">Trace</h3>
            <ol className="mt-2 flex flex-col gap-2">
              {result.trace.map((s) => (
                <li key={s.layer} className="rounded-lg border border-border bg-bg-soft p-3 text-sm">
                  <span className="font-mono font-semibold">{LAYER_NAMES[s.layer]}</span>{" "}
                  <span className={s.status === "flag" ? "font-semibold text-rose-500" : "text-emerald-600 dark:text-emerald-400"}>{s.status === "flag" ? "flagged" : "passed"}</span>
                  <p className="mt-1 text-muted">{s.note}</p>
                </li>
              ))}
            </ol>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-muted">Reply</h3>
            <p className="mt-2 rounded-lg bg-bg-soft p-3 text-sm">{result.reply}</p>
          </>
        )}
      </div>
    </div>
  );
}
