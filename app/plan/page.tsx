import type { Metadata } from "next";
import { connection } from "next/server";
import { PageHeader } from "@/components/PageHeader";
import { PlanView } from "@/components/plan/PlanView";
import { getPlan } from "@/lib/plan/store";

export const metadata: Metadata = { title: "My 52 week plan", description: "My 2027 plan toward AI engineering and AI security roles, updated every week with proof." };

export default async function PlanPage() {
  await connection(); // always read the latest saved plan
  const plan = await getPlan();
  return (
    <section className="container-x max-w-5xl py-16">
      <PageHeader eyebrow="My progress" title={plan.title} intro={plan.intro} />
      <PlanView plan={plan} />
    </section>
  );
}
