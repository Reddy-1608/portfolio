import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectFilters } from "@/components/projects/ProjectFilters";

export const metadata: Metadata = { title: "Projects", description: "Case files: the problem, my role, the metric and why, results and decisions." };

export default function ProjectsPage() {
  return (
    <section className="container-x py-16">
      <p className="eyebrow">Case files</p>
      <h1 className="mt-2 text-4xl font-bold md:text-5xl">Projects</h1>
      <p className="mt-4 max-w-2xl text-muted">Every project shows the decision behind it, not just the result.</p>
      <div className="mt-10"><ProjectFilters projects={projects} /></div>
    </section>
  );
}
