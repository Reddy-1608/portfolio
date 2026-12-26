"use client";

import Link from "next/link";
import { useState } from "react";
import { MAX_JD, matchJob, type FitResult } from "@/lib/fit/match";

const BADGE = {
  MATCH: "bg-accent text-accent-fg",
  LEARNING: "bg-amber-400 text-slate-900",
  NOT_YET: "bg-slate-500 text-white",
} as const;
const LABEL = { MATCH: "MATCH", LEARNING: "LEARNING", NOT_YET: "NOT YET" } as const;

export function FitChecker() {
  const [jd, setJd] = useState("");
  const [res, setRes] = useState<FitResult | null>(null);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <label htmlFor="jd" className="text-sm font-semibold">Job description</label>
        <textarea id="jd" rows={12} value={jd} maxLength={MAX_JD} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job advert here"
          className="mt-2 block w-full rounded-xl border border-border bg-card p-3 text-sm" />
        <div className="mt-2 flex items-center justify-between">
          <button type="button" onClick={() => setRes(matchJob(jd))} className="btn btn-primary">Check the fit</button>
          <span className="text-xs text-muted">{jd.length.toLocaleString("en-GB")} / {MAX_JD.toLocaleString("en-GB")}</span>
        </div>
        <p className="mt-4 text-sm text-muted">Nothing you paste leaves your browser.</p>
      </div>
      <div aria-live="polite" className="card min-h-[320px] p-6">
        {!res && <p className="text-muted">Each requirement in the advert is matched to real evidence, with an honest note where I am still learning.</p>}
        {res && <p className="font-semibold">{res.summary}</p>}
        {res?.truncated && <p className="mt-2 text-sm text-muted">Only the first {MAX_JD.toLocaleString("en-GB")} characters were checked.</p>}
        {res && !res.empty && (
          <ul className="mt-4 flex flex-col gap-2">
            {res.rows.map((r) => (
              <li key={r.requirement} className="flex flex-wrap items-start gap-3 rounded-lg border border-border bg-bg-soft p-3 text-sm">
                <span className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${BADGE[r.status]}`}>{LABEL[r.status]}</span>
                <span className="font-semibold">{r.requirement}</span>
                {r.evidence.length > 0 && (
                  <span className="basis-full text-muted">
                    {r.status === "MATCH" ? "Proof: " : "Progress: "}
                    {r.evidence.map((e, i) => (
                      <span key={e.href + e.label}>{i > 0 && " · "}
                        {e.href.startsWith("http") ? <a href={e.href} className="text-accent hover:underline">{e.label}</a>
                          : <Link href={e.href} className="text-accent hover:underline">{e.label}</Link>}
                      </span>
                    ))}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
