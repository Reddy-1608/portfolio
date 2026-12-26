import type { Metadata } from "next";
import Link from "next/link";
import { skillGroups } from "@/content/skills";
import { projects } from "@/content/projects";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Skills", description: "Skills, each linked to the project that proves it." };
const title = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

export default function SkillsPage() {
  return (
    <section className="container-x py-16">
      <PageHeader eyebrow="Toolbox" title="Skills, with proof" intro="No progress bars. Each skill links to the work where I used it." />
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.group} className="card p-6">
            <h2 className="text-xl font-bold">{g.group}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {g.skills.map((s) => (
                <li key={s.name}>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-muted">Used in:{" "}
                    {s.evidence.map((e, i) => (<span key={e}>{i > 0 && " · "}<Link href={`/projects/${e}/`} className="text-accent hover:underline">{title(e)}</Link></span>))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
