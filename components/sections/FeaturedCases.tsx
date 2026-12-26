import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "./SectionHeader";

export function FeaturedCases() {
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="featured">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader id="featured" eyebrow="Case files" title="Work, with the decisions shown" subtitle="Each project shows the problem, my role, the metric I chose and why, and what I would do differently." />
        <Link href="/projects/" className="btn btn-ghost mb-10">All projects →</Link>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {featuredProjects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </section>
  );
}
