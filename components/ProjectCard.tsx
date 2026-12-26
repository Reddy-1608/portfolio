import Link from "next/link";
import type { Project } from "@/content/types";

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card flex flex-col gap-4 p-6 transition-colors hover:border-accent">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">{p.area}</p>
      <h3 className="text-xl font-bold">{p.title}</h3>
      <p className="text-[15px] leading-relaxed text-muted">{p.summary}</p>
      <dl className="grid grid-cols-2 gap-2">
        {p.results.slice(0, 2).map((r) => (
          <div key={r.label} className="rounded-xl bg-bg-soft p-3">
            <dt className="sr-only">{r.label}</dt>
            <dd className="font-display text-lg font-bold text-accent">{r.value}</dd>
            <dd className="text-xs text-muted">{r.label}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm"><b>Decision:</b> {p.decision}</p>
      <Link href={`/projects/${p.slug}/`} className="mt-auto font-semibold text-accent hover:underline">
        Read the case file <span aria-hidden="true">→</span><span className="sr-only">: {p.title}</span>
      </Link>
    </article>
  );
}
