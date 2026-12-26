import { profile } from "@/content/profile";

/** The four availability facts recruiters look for first. */
export function HiringStrip({ variant = "full" }: { variant?: "full" | "compact" }) {
  if (variant === "compact") {
    return (
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted" aria-label="Availability">
        {profile.availability.map((a) => (
          <li key={a.label}>{a.value}</li>
        ))}
      </ul>
    );
  }
  return (
    <ul
      aria-label="Availability"
      className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3"
    >
      {profile.availability.map((a) => (
        <li key={a.label} className="bg-card px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">{a.label}</p>
          <p className="mt-1 font-semibold">{a.value}</p>
        </li>
      ))}
    </ul>
  );
}
