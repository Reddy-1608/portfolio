"use client";

import { useState } from "react";
import type { Project, ProjectArea } from "@/content/types";
import { ProjectCard } from "@/components/ProjectCard";

const AREAS: ("All" | ProjectArea)[] = ["All", "LLM/RAG", "AI Security", "ML", "Data"];

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const shown = area === "All" ? projects : projects.filter((p) => p.area === area);
  return (
    <>
      <h2 className="sr-only">Project list</h2>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {AREAS.map((a) => (
          <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}
            className={`chip min-h-[40px] px-4 ${area === a ? "!border-accent !text-accent" : ""}`}>{a}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </>
  );
}
