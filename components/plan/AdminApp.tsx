"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { STATUSES, STATUS_LABEL, type Plan, type PlanTask, type PlanWeek } from "@/lib/plan/types";
import { currentWeekNumber, planProgress } from "@/lib/plan/progress";

type Session = { loggedIn: boolean; passwordSet: boolean; storageReady: boolean };

const field = "w-full rounded-lg border border-border bg-transparent px-3 py-2 text-[15px] focus:border-accent focus:outline-none";

function newId() {
  return `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function AdminApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [weekNo, setWeekNo] = useState(1);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);

  const loadAll = useCallback(async () => {
    const s = (await fetch("/api/admin/session/", { cache: "no-store" }).then((r) => r.json())) as Session;
    setSession(s);
    if (s.loggedIn) {
      const p = (await fetch("/api/plan/", { cache: "no-store" }).then((r) => r.json())) as Plan;
      setPlan(p);
      const c = currentWeekNumber(p, new Date());
      setWeekNo(Math.min(Math.max(c, 1), p.weeks.length));
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load from the server
    void loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/admin/login/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    setPassword("");
    if (!res.ok) return setMsg({ kind: "err", text: data.error ?? "Login failed." });
    await loadAll();
  }

  async function logout() {
    await fetch("/api/admin/logout/", { method: "POST" });
    setPlan(null);
    setDirty(false);
    await loadAll();
  }

  async function save() {
    if (!plan) return;
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/plan/", { method: "PUT", headers: { "Content-Type": "application/json", "x-plan-admin": "1" }, body: JSON.stringify(plan) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      if (res.status === 401) await loadAll();
      return setMsg({ kind: "err", text: data.error ?? "Could not save." });
    }
    setPlan(data as Plan);
    setDirty(false);
    setMsg({ kind: "ok", text: "Saved. It is live on /plan now." });
  }

  const week = plan?.weeks.find((w) => w.week === weekNo);
  const progress = useMemo(() => (plan ? planProgress(plan) : null), [plan]);

  function updateWeek(change: (w: PlanWeek) => PlanWeek) {
    setPlan((p) => (p ? { ...p, weeks: p.weeks.map((w) => (w.week === weekNo ? change(w) : w)) } : p));
    setDirty(true);
    setMsg(null);
  }
  function updateTask(id: string, change: Partial<PlanTask>) {
    updateWeek((w) => ({ ...w, tasks: w.tasks.map((t) => (t.id === id ? { ...t, ...change } : t)) }));
  }

  if (!session) return <p className="text-muted">Loading…</p>;

  if (!session.loggedIn) {
    return (
      <form onSubmit={login} className="card glass mx-auto max-w-sm rounded-2xl p-6">
        <h2 className="text-xl font-semibold">Log in</h2>
        {!session.passwordSet && <p className="mt-2 text-sm text-amber-500">The admin password is not set up yet. Add ADMIN_PASSWORD in Vercel first.</p>}
        <label htmlFor="pw" className="mt-4 block text-sm text-muted">Password</label>
        <input id="pw" type="password" autoComplete="current-password" className={`${field} mt-1`} value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="btn btn-primary mt-4 w-full justify-center" disabled={busy || !password}>
          {busy ? "Checking…" : "Log in"}
        </button>
        {msg && <p role="alert" className={`mt-3 text-sm ${msg.kind === "err" ? "text-rose-500" : "text-emerald-500"}`}>{msg.text}</p>}
      </form>
    );
  }

  if (!plan || !week) return <p className="text-muted">Loading plan…</p>;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {progress?.done} of {progress?.total} tasks done ({progress?.percent}%)
        </p>
        <div className="flex gap-2">
          <a href="/plan/" target="_blank" rel="noopener" className="btn btn-ghost !py-2">View live page</a>
          <button type="button" onClick={logout} className="btn btn-ghost !py-2">Log out</button>
        </div>
      </div>
      {!session.storageReady && <p className="mb-4 rounded-lg border border-amber-500 p-3 text-sm text-amber-500">Storage is not connected yet, so saving will not work. Add Upstash Redis in Vercel.</p>}

      <div className="mb-6 flex items-center gap-2">
        <button type="button" className="btn btn-ghost !px-3 !py-2" onClick={() => setWeekNo((n) => Math.max(1, n - 1))} aria-label="Previous week">←</button>
        <label htmlFor="week" className="sr-only">Week</label>
        <select id="week" className={field} value={weekNo} onChange={(e) => setWeekNo(Number(e.target.value))}>
          {plan.weeks.map((w) => (
            <option key={w.week} value={w.week}>
              Week {w.week} · {w.start} · {w.theme} ({w.tasks.filter((t) => t.status === "done").length}/{w.tasks.length})
            </option>
          ))}
        </select>
        <button type="button" className="btn btn-ghost !px-3 !py-2" onClick={() => setWeekNo((n) => Math.min(plan.weeks.length, n + 1))} aria-label="Next week">→</button>
      </div>

      <div className="card rounded-2xl border border-border p-5">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label htmlFor="theme" className="text-sm text-muted">Week theme</label>
            <input id="theme" className={`${field} mt-1`} value={week.theme} maxLength={80} onChange={(e) => updateWeek((w) => ({ ...w, theme: e.target.value }))} />
          </div>
          <div>
            <label htmlFor="phase" className="text-sm text-muted">Phase</label>
            <input id="phase" className={`${field} mt-1`} value={week.phase} maxLength={80} onChange={(e) => updateWeek((w) => ({ ...w, phase: e.target.value }))} />
          </div>
        </div>

        <h3 className="mt-6 font-semibold">Tasks</h3>
        <ul className="mt-2 space-y-4">
          {week.tasks.map((t, i) => (
            <li key={t.id} className="rounded-xl border border-border p-3">
              <label htmlFor={`text-${t.id}`} className="sr-only">Task {i + 1}</label>
              <input id={`text-${t.id}`} className={field} value={t.text} maxLength={200} onChange={(e) => updateTask(t.id, { text: e.target.value })} />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <div className="flex gap-1" role="group" aria-label={`Status of task ${i + 1}`}>
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={t.status === s}
                      onClick={() => updateTask(t.id, { status: s })}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${t.status === s ? "border-accent bg-accent text-accent-fg" : "border-border text-muted"}`}
                    >
                      {STATUS_LABEL[s]}
                    </button>
                  ))}
                </div>
                <label htmlFor={`proof-${t.id}`} className="sr-only">Proof link for task {i + 1}</label>
                <input id={`proof-${t.id}`} className={`${field} min-w-0 flex-1 !py-1 text-sm`} placeholder="Proof link (https://…)" value={t.proof ?? ""} onChange={(e) => updateTask(t.id, { proof: e.target.value })} />
                <button type="button" className="text-xs text-rose-500 hover:underline" onClick={() => updateWeek((w) => ({ ...w, tasks: w.tasks.filter((x) => x.id !== t.id) }))}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-ghost mt-3 !py-2" disabled={week.tasks.length >= 12} onClick={() => updateWeek((w) => ({ ...w, tasks: [...w.tasks, { id: newId(), text: "New task", status: "todo" }] }))}>
          + Add task
        </button>

        <label htmlFor="notes" className="mt-6 block text-sm text-muted">Notes for this week (shown on the live page)</label>
        <textarea id="notes" rows={3} maxLength={600} className={`${field} mt-1`} value={week.notes ?? ""} onChange={(e) => updateWeek((w) => ({ ...w, notes: e.target.value }))} />
      </div>

      <details className="mt-6 rounded-2xl border border-border p-5">
        <summary className="cursor-pointer font-semibold">Page title and intro</summary>
        <label htmlFor="title" className="mt-3 block text-sm text-muted">Title</label>
        <input id="title" className={`${field} mt-1`} value={plan.title} maxLength={80} onChange={(e) => { setPlan({ ...plan, title: e.target.value }); setDirty(true); }} />
        <label htmlFor="intro" className="mt-3 block text-sm text-muted">Intro</label>
        <textarea id="intro" rows={2} maxLength={300} className={`${field} mt-1`} value={plan.intro} onChange={(e) => { setPlan({ ...plan, intro: e.target.value }); setDirty(true); }} />
      </details>

      <div className="sticky bottom-4 mt-6 flex items-center gap-3">
        <button type="button" onClick={save} className="btn btn-primary" disabled={busy || !dirty}>
          {busy ? "Saving…" : dirty ? "Save changes" : "All saved"}
        </button>
        {msg && <p role="status" className={`text-sm ${msg.kind === "err" ? "text-rose-500" : "text-emerald-500"}`}>{msg.text}</p>}
      </div>
    </div>
  );
}
