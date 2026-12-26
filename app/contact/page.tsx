import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { PageHeader } from "@/components/PageHeader";
import { HiringStrip } from "@/components/HiringStrip";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="container-x max-w-4xl py-16">
      <PageHeader eyebrow="Let's talk" title="Contact" intro={`Hiring for a 2027 AI placement or graduate role? ${profile.replyTime}.`} />
      <HiringStrip />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <a href={`mailto:${profile.email}`} className="card p-6 hover:border-accent"><p className="text-sm text-muted">Email</p><p className="mt-1 break-all font-semibold">{profile.email}</p></a>
        <a href={profile.linkedinUrl} className="card p-6 hover:border-accent"><p className="text-sm text-muted">LinkedIn</p><p className="mt-1 font-semibold">linkedin.com/in/manjunathreddya</p></a>
        <a href={`https://github.com/${profile.githubUsername}`} className="card p-6 hover:border-accent"><p className="text-sm text-muted">GitHub</p><p className="mt-1 font-semibold">github.com/{profile.githubUsername}</p></a>
        <a href={profile.cvPath} download className="card p-6 hover:border-accent"><p className="text-sm text-muted">CV</p><p className="mt-1 font-semibold">Download PDF</p></a>
      </div>
      {profile.bookCallUrl && <a href={profile.bookCallUrl} className="btn btn-primary mt-8">Book a 15-minute call</a>}
    </section>
  );
}
