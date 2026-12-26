import { STATUS_LABEL, type Plan, type TaskStatus } from "@/lib/plan/types";
import { currentWeekNumber, planProgress } from "@/lib/plan/progress";

const dot: Record<TaskStatus, string> = {
  done: "bg-emerald-500 border-emerald-500",
  doing: "bg-amber-400 border-amber-400",
  todo: "bg-transparent border-border",
};

function fmt(d: string) {
  return new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

export function PlanView({ plan, now = new Date() }: { plan: Plan; now?: Date }) {
  const { done, total, percent } = planProgress(plan);
  const current = currentWeekNumber(plan, now);
  const phases = [...new Set(plan.weeks.map((w) => w.phase))];
  const status =
    current === 0 ? `Starts ${fmt(plan.weeks[0]?.start ?? "")} 2027` : current > plan.weeks.length ? "Plan complete" : `Week ${current} of ${plan.weeks.length}`;

  return (
    <div>
      <div className="card glass mb-10 rounded-2xl p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="font-mono text-sm text-muted">{status}</p>
          <p className="text-sm">
            <span className="text-2xl font-bold">{done}</span> <span className="text-muted">of {total} tasks done</span>
          </p>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-border" role="progressbar" aria-label="Plan progress" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-3 text-xs text-muted">
          Last updated {new Date(plan.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {phases.map((phase) => (
        <section key={phase} className="mb-12">
          <h2 className="mb-4 text-2xl font-bold">{phase}</h2>
          <ol className="grid gap-4 md:grid-cols-2">
            {plan.weeks
              .filter((w) => w.phase === phase)
              .map((w) => {
                const isNow = w.week === current;
                const wDone = w.tasks.filter((t) => t.status === "done").length;
                return (
                  <li key={w.week} id={`week-${w.week}`} className={`card rounded-2xl border p-5 ${isNow ? "border-accent ring-2 ring-accent/40" : "border-border"}`}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-mono text-xs text-muted">
                        Week {w.week} · {fmt(w.start)}
                      </p>
                      <p className="font-mono text-xs text-muted">
                        {wDone}/{w.tasks.length}
                        {isNow && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-fg">THIS WEEK</span>}
                      </p>
                    </div>
                    <h3 className="mt-1 text-lg font-semibold">{w.theme}</h3>
                    <ul className="mt-3 space-y-2">
                      {w.tasks.map((t) => (
                        <li key={t.id} className="flex items-start gap-2 text-[15px]">
                          <span aria-hidden="true" className={`mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 ${dot[t.status]}`} />
                          <span className={t.status === "done" ? "text-muted line-through decoration-1" : ""}>
                            {t.text}
                            <span className="sr-only"> ({STATUS_LABEL[t.status]})</span>
                            {t.proof && (
                              <a href={t.proof} className="ml-2 text-sm font-semibold text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                                proof →
                              </a>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {w.notes && <p className="mt-3 border-t border-border pt-3 text-sm text-muted">{w.notes}</p>}
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
    </div>
  );
}
