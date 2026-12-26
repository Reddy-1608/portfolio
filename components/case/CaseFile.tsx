import Link from "next/link";
import type { Project } from "@/content/types";
import { VideoEmbed } from "./VideoEmbed";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-6">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">{title}</h2>
      <div className="mt-2 text-[17px] leading-relaxed">{children}</div>
    </section>
  );
}

export function CaseFile({ project: p }: { project: Project }) {
  return (
    <article className="container-x max-w-4xl py-16">
      <Link href="/projects/" className="text-sm font-semibold text-accent hover:underline">← All projects</Link>
      <p className="eyebrow mt-6">Case file · {p.area} · {p.date}</p>
      <h1 className="mt-2 text-4xl font-bold md:text-5xl">{p.title}</h1>
      <p className="mt-4 text-lg text-muted">{p.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
      {p.repo && <a href={p.repo} className="btn btn-primary mt-6">View the code on GitHub</a>}
      <div className="mt-10"><VideoEmbed url={p.video} title={p.title} /></div>
      <div className="mt-10">
        <Block title="Problem">{p.problem}</Block>
        <Block title="My role">{p.role}</Block>
        <Block title="Data">{p.data}</Block>
        <Block title="Approach">{p.approach}</Block>
        <Block title="Metric and why"><b>{p.metric.name}.</b> {p.metric.why}</Block>
        <Block title="Results">
          <dl className="grid gap-3 sm:grid-cols-3">
            {p.results.map((r) => (
              <div key={r.label} className="card p-4"><dt className="text-sm text-muted">{r.label}</dt><dd className="font-display text-2xl font-bold text-accent">{r.value}</dd></div>
            ))}
          </dl>
        </Block>
        <Block title="Decision">{p.decision}</Block>
        <Block title="Limitations and ethics">{p.limitations}</Block>
      </div>
    </article>
  );
}
