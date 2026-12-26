import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { education, experience } from "@/content/education";
import { certifications } from "@/content/certifications";
import { skillGroups } from "@/content/skills";
import { HiringStrip } from "@/components/HiringStrip";

export const metadata: Metadata = { title: "One-page view for recruiters", description: "Everything on one fast, printable page." };

export default function QuickPage() {
  return (
    <section className="container-x max-w-4xl py-12 print:py-0">
      <h1 className="text-4xl font-bold">{profile.name}</h1>
      <p className="mt-1 text-lg font-semibold">{profile.headline}</p>
      <p className="mt-1 text-muted">{profile.location} · <a href={`mailto:${profile.email}`} className="text-accent">{profile.email}</a> · <a href={profile.linkedinUrl} className="text-accent">LinkedIn</a> · <a href={`https://github.com/${profile.githubUsername}`} className="text-accent">GitHub</a></p>
      <div className="mt-6"><HiringStrip /></div>
      <h2 className="mt-10 text-2xl font-bold">Summary</h2>
      <p className="mt-2">{profile.valueLine}</p>
      <h2 className="mt-10 text-2xl font-bold">Top projects</h2>
      <ul className="mt-3 flex flex-col gap-4">
        {featuredProjects.map((p) => (
          <li key={p.slug} className="break-inside-avoid">
            <Link href={`/projects/${p.slug}/`} className="font-bold text-accent hover:underline">{p.title}</Link>
            <p className="text-sm">{p.summary} <b>Result:</b> {p.results.map((r) => `${r.value} ${r.label}`).join(", ")}.</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-2xl font-bold">Experience</h2>
      {experience.map((x) => <p key={x.company} className="mt-2"><b>{x.role}</b>, {x.company} · {x.dates}. {x.points.join(" ")}</p>)}
      <h2 className="mt-10 text-2xl font-bold">Education</h2>
      <ul className="mt-2">{education.slice(0, 2).map((e) => <li key={e.title}><b>{e.title}</b>, {e.place} · {e.dates}{e.detail && e.title.startsWith("B.Tech") ? ` · ${e.detail}` : ""}</li>)}</ul>
      <h2 className="mt-10 text-2xl font-bold">Skills</h2>
      <p className="mt-2">{skillGroups.flatMap((g) => g.skills.map((s) => s.name)).join(" · ")}</p>
      <h2 className="mt-10 text-2xl font-bold">Certifications</h2>
      <ul className="mt-2">{certifications.map((c) => <li key={c.name}>{c.name} ({c.issuer}, {c.date})</li>)}</ul>
      <div className="mt-10 flex flex-wrap gap-3 print:hidden">
        <a href={profile.cvPath} download className="btn btn-primary">Download CV</a>
        <Link href="/fit/" className="btn btn-ghost">Check the fit for your advert</Link>
      </div>
    </section>
  );
}
