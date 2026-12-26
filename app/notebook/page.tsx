import type { Metadata } from "next";
import { notebook } from "@/content/notebook";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Lab notebook", description: "What I shipped, week by week, with proof." };

export default function NotebookPage() {
  return (
    <section className="container-x max-w-4xl py-16">
      <PageHeader eyebrow="My progress" title="Lab notebook" intro="What I built and learned, newest first. Every entry with a link has proof behind it." />
      <ol className="relative border-l border-border pl-6">
        {notebook.map((n) => (
          <li key={n.text} className="mb-8">
            <span aria-hidden="true" className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-accent" />
            <p className="font-mono text-sm text-muted">{n.date}</p>
            <p className="mt-1 text-[17px]">{n.text}</p>
            {n.proof && <a href={n.proof} className="mt-1 inline-block text-sm font-semibold text-accent hover:underline">See the proof →</a>}
          </li>
        ))}
      </ol>
    </section>
  );
}
