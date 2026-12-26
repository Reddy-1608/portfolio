import type { Metadata } from "next";
import { achievements } from "@/content/achievements";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Achievements" };

export default function AchievementsPage() {
  return (
    <section className="container-x max-w-4xl py-16">
      <PageHeader eyebrow="Recognition" title="Achievements" />
      <figure className="card mb-6 p-8">
        <blockquote className="font-display text-2xl leading-snug">“A methodical and detail-oriented approach to problem-solving.”</blockquote>
        <figcaption className="mt-4 text-sm text-muted">Director, InLighnX Global · letter of recommendation, AI and ML internship</figcaption>
      </figure>
      <ul className="grid gap-4 md:grid-cols-3">
        {achievements.map((a) => (<li key={a.title} className="card p-6"><p className="font-bold">{a.title}</p><p className="mt-2 text-sm text-muted">{a.detail}</p></li>))}
      </ul>
    </section>
  );
}
