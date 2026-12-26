import type { Metadata } from "next";
import { education, experience } from "@/content/education";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Education and experience" };

export default function EducationPage() {
  return (
    <section className="container-x max-w-4xl py-16">
      <PageHeader eyebrow="Background" title="Education and experience" />
      <h2 className="text-2xl font-bold">Experience</h2>
      {experience.map((x) => (
        <div key={x.company} className="card mt-4 p-6">
          <p className="font-bold">{x.role} · {x.companyUrl ? <a href={x.companyUrl} className="text-accent hover:underline">{x.company}</a> : x.company}</p>
          <p className="text-sm text-muted">{x.dates}</p>
          <ul className="mt-3 list-disc pl-5">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}
      <h2 className="mt-12 text-2xl font-bold">Education</h2>
      <ol className="mt-4 flex flex-col gap-4">
        {education.map((e) => (
          <li key={e.title} className="card p-6">
            <p className="font-bold">{e.title}</p>
            <p className="text-sm text-muted">{e.place} · {e.dates}</p>
            {e.detail && <p className="mt-2">{e.detail}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
