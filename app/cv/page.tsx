import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "CV" };

export default function CvPage() {
  return (
    <section className="container-x max-w-4xl py-16">
      <PageHeader eyebrow="CV" title="My CV" intro="One to two pages, UK format." />
      <a href={profile.cvPath} download className="btn btn-primary">Download CV (PDF)</a>
      <object data={profile.cvPath} type="application/pdf" className="mt-8 hidden h-[80vh] w-full rounded-2xl border border-border md:block" aria-label="CV preview">
        <p className="text-muted">Your browser can&apos;t show the PDF here. Use the download button.</p>
      </object>
    </section>
  );
}
