import type { Metadata } from "next";
import { FitChecker } from "@/components/fit/FitChecker";

export const metadata: Metadata = { title: "Job fit check", description: "Paste a job description and see how Manjunath's skills and projects match it." };

export default function FitPage() {
  return (
    <section className="container-x py-16">
      <p className="eyebrow">For recruiters</p>
      <h1 className="mt-2 text-4xl font-bold md:text-5xl">Does my profile fit your role?</h1>
      <p className="mt-4 max-w-2xl text-muted">Paste a job description. Each requirement is matched to real evidence (a project, a certificate or a course), with an honest note where I am still learning.</p>
      <div className="mt-10"><FitChecker /></div>
    </section>
  );
}
