import Link from "next/link";
import { notebook } from "@/content/notebook";
import { SectionHeader } from "./SectionHeader";

export function NotebookTeaser() {
  return (
    <section className="container-x py-20 md:py-24" aria-labelledby="nb">
      <SectionHeader id="nb" eyebrow="Lab notebook" title="What I shipped, week by week" subtitle="Each entry links to proof." />
      <ol className="border-t border-border">
        {notebook.slice(0, 4).map((n) => (
          <li key={n.text} className="flex flex-wrap gap-4 border-b border-border py-4">
            <span className="w-24 font-mono text-sm text-muted">{n.date}</span>
            <span className="flex-1">{n.text} {n.proof && <a href={n.proof} className="font-semibold text-accent hover:underline">Proof</a>}</span>
          </li>
        ))}
      </ol>
      <Link href="/notebook/" className="btn btn-ghost mt-8">Full notebook →</Link>
    </section>
  );
}
