import type { Metadata } from "next";
import { LabConsole } from "@/components/lab/LabConsole";

export const metadata: Metadata = { title: "Try to break my AI", description: "A live prompt-injection lab: try to trick the assistant and see which defence layer stops you." };

export default function LabPage() {
  return (
    <section className="container-x py-16">
      <p className="eyebrow">Live lab</p>
      <h1 className="mt-2 text-4xl font-bold md:text-5xl">Try to break my AI</h1>
      <p className="mt-4 max-w-2xl text-muted">Throw prompt injection, jailbreaks or hidden instructions at this assistant. Each message passes through four defence layers, and the trace shows exactly which one caught you.</p>
      <p className="mt-3 max-w-2xl rounded-xl border border-border bg-bg-soft p-3 text-sm">Rule-based demo of the defence layers from my PromptShield project. A live-LLM version is coming. Everything runs in your browser.</p>
      <div className="mt-10"><LabConsole /></div>
    </section>
  );
}
