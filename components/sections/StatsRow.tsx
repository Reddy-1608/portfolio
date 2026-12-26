import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";

export function StatsRow() {
  const stats = [
    { value: String(projects.length), label: "Projects" },
    { value: "0.822", label: "Best PR-AUC (fraud model)" },
    { value: String(certifications.length), label: "Certifications" },
    { value: "MSc", label: "AI with Industry, Leicester" },
  ];
  return (
    <div className="container-x mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="card p-4 text-center">
          <p className="font-display text-3xl font-bold text-gradient">{s.value}</p>
          <p className="mt-1 text-xs font-medium text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
