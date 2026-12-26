import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AdminApp } from "@/components/plan/AdminApp";

export const metadata: Metadata = { title: "Plan admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <section className="container-x max-w-3xl py-16">
      <PageHeader eyebrow="Private" title="Edit my 52 week plan" intro="Changes go live on the plan page as soon as you save." />
      <AdminApp />
    </section>
  );
}
