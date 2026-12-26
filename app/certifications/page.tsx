import type { Metadata } from "next";
import { certifications } from "@/content/certifications";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Certifications" };

export default function CertificationsPage() {
  return (
    <section className="container-x max-w-4xl py-16">
      <PageHeader eyebrow="Verified learning" title="Certifications" intro="Newest first. Where a credential link exists you can verify it yourself." />
      <ul className="grid gap-4 md:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.name} className="card p-6">
            <p className="font-bold">{c.name}</p>
            <p className="text-sm text-muted">{c.issuer} · {c.date}</p>
            {c.verifyUrl ? <a href={c.verifyUrl} className="mt-3 inline-block font-semibold text-accent hover:underline">Verify →</a>
              : <p className="mt-3 text-sm text-muted">Credential link coming soon</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
